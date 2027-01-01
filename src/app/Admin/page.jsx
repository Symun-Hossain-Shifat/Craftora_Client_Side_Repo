'use client'
import { authClient } from "@/lib/auth-client";

export default function Adminpage () { 

    const handleLogout = async () => {
    
            await authClient.signOut();
            alert('Logout Successfull')
            
    
    }  

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1 className="text-4xl font-bold">Admin Page</h1>
            <p className="mt-4 text-lg text-gray-600">This is the admin page of the application.</p> 
            <button
                        onClick={handleLogout}
                        className="ml-1 rounded-full bg-amber-900 px-3 py-2 text-xs font-semibold text-amber-50 transition hover:bg-amber-800 sm:px-4 sm:text-sm"
                    >
                        Logout
                    </button>
        </div>
    );
}