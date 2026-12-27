"use client";
import { cn } from "cn";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFish } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { supabase } from "@/utils/supabase";
import { useAuth } from "@/app/_hooks/useAuth";
import { useRouter } from "next/navigation";

const Header: React.FC = () => {
  const router = useRouter();
  const { isLoading, session } = useAuth();
  const logout = async () => {
    await supabase.auth.signOut();
    router.replace("/");
  };

  return (
    <header>
      <div className="bg-slate-800 py-2">
        <div
          className={cn(
            "mx-4 max-w-2xl md:mx-auto",
            "flex flex-wrap items-center justify-between gap-2",
            "text-lg font-bold text-white",
          )}
        >
          <div>
            <Link href="/">
              <FontAwesomeIcon icon={faFish} className="mr-1" />
              YunomiPixel Blog
            </Link>
          </div>
          <nav aria-label="main menu" className="flex flex-wrap gap-3">

            {!isLoading &&
              (session ? (
                <button onClick={logout}>Logout</button>
              ) : (
                <Link href="/login">Login</Link>
              ))}

            <Link href="/about">About</Link>
            <Link href="/admin">Admin</Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;