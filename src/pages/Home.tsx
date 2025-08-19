import React, { useState} from "react";
import { Code, Layout } from "@stellar/design-system";
import { Coins, Menu, X } from 'lucide-react';
import { CreateGoal } from '../components/create-components/CreateGoal';
import { CreateGroup } from '../components/create-components/CreateGroup';
import { WalletState } from '../types/stellar';
import { Dashboard } from '../components/create-components/Dashboard';

// const Home: React.FC = () => {
  // const [wallet, setWallet] = useState<WalletState>({
  //   isConnected: false,
  //   address: '',
  //   balance: 0
  // });
//   <Layout.Content>
//     <Layout.Inset>
//       <h1 className="text-3xl font-bold underline">Welcome to YoSacco!</h1>
//       <p>
//         Saving Trustlessly and Securely with Stellar!
//       </p>


//       <h2>Developing your contracts</h2>
//       <p>
//         Your contracts are located in the contracts/ directory, and you can
//         modify them to suit your needs.
//       </p>
//       <p>
//         As you update them, the <Code size="md">stellar scaffold watch</Code>{" "}
//         command will automatically recompile them and update the dapp with the
//         latest changes.
//       </p>
//       <h2>Interacting with contracts from the frontend</h2>
//       Scaffold stellar automatically builds your contract packages, and you can
//       import them in your frontend code like this:
//       <pre>
//         <Code size="md">{`import stellar_hello_world_contract from "./contracts/stellar_hello_world_contract.ts";`}</Code>
//       </pre>
//       <p>And then you can call the contract methods like this:</p>
//       <pre>
//         <Code size="md">{`const statusMessage = await stellar_hello_world_contract.hello({"to": "world"});`}</Code>
//       </pre>
//       <p>
//         By doing this, you can use the contract methods in your components. If
//         your contract emits events, check out the{" "}
//         <Code size="md">useSubscription</Code> hook in the hooks/ folder to
//         listen to them.
//       </p>
//       <h2>Interacting with wallets</h2>
//       <p>
//         This project is already integrated with Stellar Wallet Kit, and the
//         {` useWallet `} hook is available for you to use in your components. You
//         can use it to connect to get connected account information.
//       </p>
//       <h2>Deploying your app</h2>
//       <p>
//         To deploy your contracts, use the{" "}
//         <Code size="md">stellar contract deploy</Code> command (
//         <a href="https://developers.stellar.org/docs/build/guides/cli/install-deploy">
//           docs
//         </a>
//         ) to deploy to the appropriate Stellar network.
//       </p>
//       <p>
//         Build your frontend application code with{" "}
//         <Code size="md">npm run build</Code> and deploying the output in the
//         <Code size="md">dist/</Code> directory.
//       </p>
//     </Layout.Inset>
//   </Layout.Content>
function Home() {

  const [showCreateGoal, setShowCreateGoal] = useState(false);
  const [showCreateGroup, setShowCreateGroup] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleCreateGoalSuccess = () => {
    // Trigger dashboard refresh
    window.location.reload();
  };

  const handleCreateGroupSuccess = () => {
    // Trigger dashboard refresh
    window.location.reload();
  };
  return (
    <>
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-3xl font-bold underline">Welcome to YoSacco!</h1>
      <div className="flex justify-center items-center h-screen">

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Dashboard 
          // wallet={wallet}
          onCreateGoal={() => setShowCreateGoal(true)}
          onCreateGroup={() => setShowCreateGroup(true)}
        />
      </main>

      {/* Modals */}
      {showCreateGoal && (
        <CreateGoal
          // walletAddress={wallet.address}
          onClose={() => setShowCreateGoal(false)}
          onSuccess={handleCreateGoalSuccess}
        />
      )}

      {showCreateGroup && (
        <CreateGroup
          // walletAddress={wallet.address}
          onClose={() => setShowCreateGroup(false)}
          onSuccess={handleCreateGroupSuccess}
        />
      )}
      </div>
    </div>
    </>
  );
}

export default Home;
