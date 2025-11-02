"use client";

import { useEffect } from "react";
import { addTransaction, getTransaction, printAllTransactions} from "@/lib/db.js";
import SWRegister from "@/Components/SWRegister";

export default function Home() {
  
  useEffect(() => {
    async function testDB() {
      // Add a transaction
      await addTransaction({
        tx_id: "123",
        amount: 500,
        status: "PENDING",
      });

      // Get the transaction
      const tx = await getTransaction("123");
      console.log("Fetched Transaction:", tx);
      console.log("All DBs:", await window.indexedDB.databases());
    }
    printAllTransactions();
    testDB();
  }, []);

  return (
    <div>
      <SWRegister />
      <h1>Offline Payments Engine</h1>
    </div>
  );
}
