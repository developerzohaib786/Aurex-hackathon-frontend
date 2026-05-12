"use client";

import {
  ClerkLoaded,
  ClerkLoading,
  SignInButton,
  SignUpButton,
  UserButton,
  useUser,
} from "@clerk/nextjs";

export function AuthControls() {
  const { isSignedIn } = useUser();

  return (
    <div className="flex items-center gap-3">
      <ClerkLoaded>
        {isSignedIn ? (
          <UserButton />
        ) : (
          <>
            <SignInButton mode="modal">
              <button className="inline-flex h-9 items-center justify-center rounded-full border border-solid border-black/[.08] px-4 text-sm font-medium transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a]">
                Sign in
              </button>
            </SignInButton>
            <SignUpButton mode="modal">
              <button className="inline-flex h-9 items-center justify-center rounded-full bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]">
                Sign up
              </button>
            </SignUpButton>
          </>
        )}
      </ClerkLoaded>

      <ClerkLoading>
        <div className="h-9 w-24 rounded-full border border-solid border-black/[.08] dark:border-white/[.145]" />
      </ClerkLoading>
    </div>
  );
}
