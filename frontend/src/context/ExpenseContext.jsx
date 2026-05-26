import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import API from "../services/api";

const ExpenseContext =
  createContext();

export const ExpenseProvider =
  ({ children }) => {

    const [transactions,
      setTransactions] =
      useState([]);

    // FETCH ALL TRANSACTIONS

    const fetchTransactions =
      async () => {

        try {

          const response =
            await API.get(
              "/transactions"
            );

          setTransactions(
            response.data
          );

        } catch (error) {

          console.log(error);
        }
      };

    // LOAD DATA WHEN APP STARTS

    useEffect(() => {

      fetchTransactions();

    }, []);

    return (

      <ExpenseContext.Provider
        value={{
          transactions,
          setTransactions,
          fetchTransactions,
        }}
      >

        {children}

      </ExpenseContext.Provider>
    );
  };

export const useExpense =
  () => useContext(
    ExpenseContext
  );