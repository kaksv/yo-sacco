#![no_std]
use soroban_sdk::{
    contract, contractimpl, contracttype, symbol_short,
    Address, Env, Map, String, Symbol, Vec, log
};

#[derive(Clone)]
#[contracttype]
pub struct SavingsGoal {
    pub id: u64,
    pub owner: Address,
    pub name: String,
    pub description: String,
    pub target_amount: i128,
    pub current_amount: i128,
    pub deadline: u64,
    pub created_at: u64,
    pub is_active: bool,
}

#[derive(Clone)]
#[contracttype]
pub struct GroupSavings {
    pub id: u64,
    pub name: String,
    pub description: String,
    pub target_amount: i128,
    pub current_amount: i128,
    pub deadline: u64,
    pub created_at: u64,
    pub members: Map<Address, i128>,
    pub is_active: bool,
}

#[derive(Clone)]
#[contracttype]
pub enum DataKey {
    GoalCounter,
    GroupCounter,
    Goal(u64),
    Group(u64),
    UserGoals(Address),
    UserGroups(Address),
    Pool,
}

const POOL_FEE_SUCCESS: i128 = 1; // 1% fee on successful goals
const POOL_FEE_FAILURE: i128 = 5; // 5% penalty on failed goals

#[contract]
pub struct SavingsSacco;

#[contractimpl]
impl SavingsSacco {
    pub fn initialize(env: Env) {
        env.storage().instance().set(&DataKey::GoalCounter, &0u64);
        env.storage().instance().set(&DataKey::GroupCounter, &0u64);
        env.storage().instance().set(&DataKey::Pool, &0i128);
    }

    pub fn create_individual_goal(
        env: Env,
        owner: Address,
        name: String,
        description: String,
        target_amount: i128,
        deadline: u64,
    ) -> u64 {
        owner.require_auth();

        let mut counter: u64 = env.storage().instance().get(&DataKey::GoalCounter).unwrap_or(0);
        counter += 1;

        let goal = SavingsGoal {
            id: counter,
            owner: owner.clone(),
            name,
            description,
            target_amount,
            current_amount: 0,
            deadline,
            created_at: env.ledger().timestamp(),
            is_active: true,
        };

        env.storage().persistent().set(&DataKey::Goal(counter), &goal);
        
        // Update user's goals list
        let mut user_goals: Vec<u64> = env.storage()
            .persistent()
            .get(&DataKey::UserGoals(owner.clone()))
            .unwrap_or(Vec::new(&env));
        user_goals.push_back(counter);
        env.storage().persistent().set(&DataKey::UserGoals(owner), &user_goals);
        
        env.storage().instance().set(&DataKey::GoalCounter, &counter);
        
        log!(&env, "Individual goal created: {}", counter);
        counter
    }

    pub fn create_group_savings(
        env: Env,
        creator: Address,
        name: String,
        description: String,
        target_amount: i128,
        deadline: u64,
    ) -> u64 {
        creator.require_auth();

        let mut counter: u64 = env.storage().instance().get(&DataKey::GroupCounter).unwrap_or(0);
        counter += 1;

        let mut members = Map::new(&env);
        members.set(creator.clone(), 0i128);

        let group = GroupSavings {
            id: counter,
            name,
            description,
            target_amount,
            current_amount: 0,
            deadline,
            created_at: env.ledger().timestamp(),
            members,
            is_active: true,
        };

        env.storage().persistent().set(&DataKey::Group(counter), &group);
        
        // Update user's groups list
        let mut user_groups: Vec<u64> = env.storage()
            .persistent()
            .get(&DataKey::UserGroups(creator.clone()))
            .unwrap_or(Vec::new(&env));
        user_groups.push_back(counter);
        env.storage().persistent().set(&DataKey::UserGroups(creator), &user_groups);
        
        env.storage().instance().set(&DataKey::GroupCounter, &counter);
        
        log!(&env, "Group savings created: {}", counter);
        counter
    }

    pub fn contribute_to_goal(env: Env, contributor: Address, goal_id: u64, amount: i128) {
        contributor.require_auth();

        let mut goal: SavingsGoal = env.storage()
            .persistent()
            .get(&DataKey::Goal(goal_id))
            .expect("Goal not found");

        assert!(goal.is_active, "Goal is not active");
        assert!(goal.owner == contributor, "Only goal owner can contribute");
        assert!(env.ledger().timestamp() <= goal.deadline, "Goal deadline passed");

        goal.current_amount += amount;
        env.storage().persistent().set(&DataKey::Goal(goal_id), &goal);
        
        log!(&env, "Contribution made to goal {}: {}", goal_id, amount);
    }

    pub fn contribute_to_group(env: Env, contributor: Address, group_id: u64, amount: i128) {
        contributor.require_auth();

        let mut group: GroupSavings = env.storage()
            .persistent()
            .get(&DataKey::Group(group_id))
            .expect("Group not found");

        assert!(group.is_active, "Group is not active");
        assert!(env.ledger().timestamp() <= group.deadline, "Group deadline passed");

        // Add contributor to group if not already a member
        if !group.members.contains_key(contributor.clone()) {
            group.members.set(contributor.clone(), 0i128);
            
            // Update user's groups list
            let mut user_groups: Vec<u64> = env.storage()
                .persistent()
                .get(&DataKey::UserGroups(contributor.clone()))
                .unwrap_or(Vec::new(&env));
            user_groups.push_back(group_id);
            env.storage().persistent().set(&DataKey::UserGroups(contributor.clone()), &user_groups);
        }

        let current_contribution = group.members.get(contributor.clone()).unwrap_or(0);
        group.members.set(contributor.clone(), current_contribution + amount);
        group.current_amount += amount;

        env.storage().persistent().set(&DataKey::Group(group_id), &group);
        
        log!(&env, "Contribution made to group {}: {}", group_id, amount);
    }

    pub fn claim_individual_goal(env: Env, owner: Address, goal_id: u64) -> i128 {
        owner.require_auth();

        let mut goal: SavingsGoal = env.storage()
            .persistent()
            .get(&DataKey::Goal(goal_id))
            .expect("Goal not found");

        assert!(goal.is_active, "Goal is not active");
        assert!(goal.owner == owner, "Only goal owner can claim");

        let current_time = env.ledger().timestamp();
        let mut pool_amount: i128 = env.storage().instance().get(&DataKey::Pool).unwrap_or(0);
        
        goal.is_active = false;

        if goal.current_amount >= goal.target_amount {
            // Goal achieved - 1% fee to pool
            let fee = (goal.current_amount * POOL_FEE_SUCCESS) / 100;
            let payout = goal.current_amount - fee;
            pool_amount += fee;
            
            env.storage().instance().set(&DataKey::Pool, &pool_amount);
            env.storage().persistent().set(&DataKey::Goal(goal_id), &goal);
            
            log!(&env, "Goal {} claimed successfully. Payout: {}", goal_id, payout);
            payout
        } else if current_time > goal.deadline {
            // Goal failed - 5% penalty to pool
            let penalty = (goal.current_amount * POOL_FEE_FAILURE) / 100;
            let payout = goal.current_amount - penalty;
            pool_amount += penalty;
            
            env.storage().instance().set(&DataKey::Pool, &pool_amount);
            env.storage().persistent().set(&DataKey::Goal(goal_id), &goal);
            
            log!(&env, "Goal {} failed. Payout after penalty: {}", goal_id, payout);
            payout
        } else {
            panic!("Goal not yet complete or expired");
        }
    }

    pub fn claim_group_savings(env: Env, member: Address, group_id: u64) -> i128 {
        member.require_auth();

        let mut group: GroupSavings = env.storage()
            .persistent()
            .get(&DataKey::Group(group_id))
            .expect("Group not found");

        assert!(group.is_active, "Group is not active");
        assert!(group.members.contains_key(member.clone()), "Not a group member");

        let current_time = env.ledger().timestamp();
        let member_contribution = group.members.get(member.clone()).unwrap_or(0);
        let mut pool_amount: i128 = env.storage().instance().get(&DataKey::Pool).unwrap_or(0);

        group.is_active = false;

        if group.current_amount >= group.target_amount {
            // Goal achieved - distribute proportionally with 1% fee
            let fee = (group.current_amount * POOL_FEE_SUCCESS) / 100;
            let distributable = group.current_amount - fee;
            let member_share = (distributable * member_contribution) / group.current_amount;
            
            pool_amount += fee;
            env.storage().instance().set(&DataKey::Pool, &pool_amount);
            env.storage().persistent().set(&DataKey::Group(group_id), &group);
            
            log!(&env, "Group {} member share: {}", group_id, member_share);
            member_share
        } else if current_time > group.deadline {
            // Goal failed - return with 5% penalty
            let penalty = (member_contribution * POOL_FEE_FAILURE) / 100;
            let member_payout = member_contribution - penalty;
            
            pool_amount += penalty;
            env.storage().instance().set(&DataKey::Pool, &pool_amount);
            env.storage().persistent().set(&DataKey::Group(group_id), &group);
            
            log!(&env, "Group {} failed. Member payout: {}", group_id, member_payout);
            member_payout
        } else {
            panic!("Group goal not yet complete or expired");
        }
    }

    pub fn get_individual_goal(env: Env, goal_id: u64) -> Option<SavingsGoal> {
        env.storage().persistent().get(&DataKey::Goal(goal_id))
    }

    pub fn get_group_savings(env: Env, group_id: u64) -> Option<GroupSavings> {
        env.storage().persistent().get(&DataKey::Group(group_id))
    }

    pub fn get_user_goals(env: Env, user: Address) -> Vec<u64> {
        env.storage()
            .persistent()
            .get(&DataKey::UserGoals(user))
            .unwrap_or(Vec::new(&env))
    }

    pub fn get_user_groups(env: Env, user: Address) -> Vec<u64> {
        env.storage()
            .persistent()
            .get(&DataKey::UserGroups(user))
            .unwrap_or(Vec::new(&env))
    }

    pub fn get_pool_balance(env: Env) -> i128 {
        env.storage().instance().get(&DataKey::Pool).unwrap_or(0)
    }
}