"use client";

import { useEffect, useState } from "react";
import api from "../../../api/http";
import { useSelector } from "react-redux";
import ClientCardMain from "./ClientCardMain";
import { ClientCardProps } from "./SingleClientCard";

type AuthState = {
  token: string | null;
  user: unknown;
  error: string | null;
};

export default function AllClients() {
  const token = useSelector((state: { auth: AuthState }) => state.auth.token);
  const [mounted, setMounted] = useState(false);
  const [clientsData, setClientsData] = useState<Omit<ClientCardProps, "status">[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const getRandomStatus = (): "Critical" | "Engagement" | "Routine" => {
    const statuses: ("Critical" | "Engagement" | "Routine")[] = ["Critical", "Engagement", "Routine"];
    return statuses[Math.floor(Math.random() * statuses.length)];
  };

  useEffect(() => {
    let isMounted = true;

    if (!token) {
      // If no token, just set mounted and loading false early
      setMounted(true);
      setLoading(false);
      return;
    }

    api
      .get("/client-cards", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        if (!isMounted) return;
        const data = res.data;
        if (data && Array.isArray(data.clientCards)) {
          setClientsData(data.clientCards);
          setError(null);
        } else {
          setClientsData([]);
          setError("Invalid data format received");
        }
        setLoading(false);
        setMounted(true);
      })
      .catch(() => {
        if (!isMounted) return;
        setClientsData([]);
        setError("Failed to load client data");
        setLoading(false);
        setMounted(true);
      });

    return () => {
      isMounted = false;
    };
  }, [token]);

  return (
    <div className="w-full">
      <div className="w-full flex justify-center border-b border-[#FFE5CC] bg-white">
        <div className="flex w-full max-w-6xl"></div>
      </div>

      {!mounted || loading ? (
        <div className="p-6 text-center text-xl text-black">Loading clients...</div>
      ) : error ? (
        <div className="p-6 text-center text-xl text-red-600">{error}</div>
      ) : (
        <div className="grid grid-cols-2 gap-6 p-6">
          {clientsData.map((client, idx) => (
            <ClientCardMain key={idx} {...client} status={getRandomStatus()} />
          ))}
        </div>
      )}
    </div>
  );
}
