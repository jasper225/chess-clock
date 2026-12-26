"use client";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";



export default function TournamentDashboard() {
    const router = useRouter();
    const [error, setError] = useState("");
    const [participants, setParticipants] = useState([]);
    const [games, setGames] = useState([]);
    
    return (
        <main>
            
        </main>
    )
}