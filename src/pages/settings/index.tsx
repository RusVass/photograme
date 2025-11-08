import Layout from "@/components/layout";
import * as React from "react";
import { useUserAuth } from "@/context/userAuthContext";

interface ISettingsProps {}

const Settings: React.FunctionComponent<ISettingsProps> = () => {
  const { user } = useUserAuth();

  return (
    <Layout>
      <div className="flex flex-col">
        <h1 className="text-2xl font-bold mb-6">Settings</h1>
        <div className="bg-white rounded-lg shadow-sm p-6 space-y-4">
          <div>
            <h2 className="text-lg font-semibold mb-2">Account</h2>
            <p className="text-gray-600">Email: {user?.email || "Not available"}</p>
          </div>
          <div>
            <h2 className="text-lg font-semibold mb-2">Privacy</h2>
            <p className="text-gray-600">Privacy settings coming soon.</p>
          </div>
          <div>
            <h2 className="text-lg font-semibold mb-2">Preferences</h2>
            <p className="text-gray-600">App preferences coming soon.</p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Settings;

