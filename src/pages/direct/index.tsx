import Layout from "@/components/layout";
import * as React from "react";

interface IDirectProps {}

const Direct: React.FunctionComponent<IDirectProps> = () => {
  return (
    <Layout>
      <div className="flex flex-col">
        <h1 className="text-2xl font-bold mb-6">Direct Messages</h1>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <p className="text-gray-600">No messages yet.</p>
        </div>
      </div>
    </Layout>
  );
};

export default Direct;

