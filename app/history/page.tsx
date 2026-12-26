import React, { Suspense } from "react";
import HistoryContent from "@/components/historycontent";


const page = () => {
  return (
    <div>
      <div>
        <h1>HISTORY content</h1>
        <Suspense fallback={<div>Loading...</div>}>
          <HistoryContent />
        </Suspense>
      </div>
    </div>
  );
};

export default page;
