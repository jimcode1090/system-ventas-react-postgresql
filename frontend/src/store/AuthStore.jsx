import {create} from "zustand";
import {supabaseConfig} from "../supabase/supabase.config.js";


export const useAuthStore = () => create((setState, getState) => ({
    loginGoogle: async () => {
        await supabaseConfig.auth.signInWithOAuth({
            provider: 'google',
        })
    },
    logout: async () => {
        await supabaseConfig.auth.signOut()
    }
}))