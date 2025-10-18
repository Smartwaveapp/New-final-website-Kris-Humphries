import { NextResponse } from "next/server";

type NewsletterPayload = {
  email?: string;
  name?: string;
};

type StoredSubscriber = {
  email: string;
  name?: string;
  subscribedAt: string;
};

declare global {
  var __newsletterStore: StoredSubscriber[] | undefined;
}

const getStore = () => {
  if (!globalThis.__newsletterStore) {
    globalThis.__newsletterStore = [];
  }

  return globalThis.__newsletterStore;
};

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let payload: NewsletterPayload;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const email = payload.email?.trim().toLowerCase();
  const name = payload.name?.trim();

  if (!email) {
    return NextResponse.json({ error: "Email is required." }, { status: 400 });
  }

  const emailPattern = /^[\w.!#$%&'*+/=?`{|}~^-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

  if (!emailPattern.test(email)) {
    return NextResponse.json({ error: "Enter a valid email." }, { status: 400 });
  }

  const store = getStore();
  const existing = store.find((subscriber) => subscriber.email === email);

  if (existing) {
    return NextResponse.json({ success: true, status: "already-subscribed" });
  }

  store.push({
    email,
    name,
    subscribedAt: new Date().toISOString(),
  });

  return NextResponse.json({ success: true, status: "subscribed" });
}
