// src/app/page.tsx
"use client"; // ←【超重要】SWRなどクライアント側で動く機能を使う魔法の言葉！

import useSWR from 'swr';
// ↓ これを追加！
import { TransactionItem } from '../components/TransactionItem';
// SWRに「どうやってデータを取ってくるか」を教える関数
const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function Home() {
  // SWRの登場！ dataに家計簿データ、isLoadingに読み込み状態が入ります
  const { data, error, isLoading } = useSWR('/api/records', fetcher);

  // エラー時とローディング時の画面
  if (error) return <div className="text-red-500 p-4">データの読み込みに失敗しました😢</div>;
  
  // APIでわざと1秒遅らせた効果がここで出ます！
  if (isLoading) return <div className="text-blue-500 p-4 animate-pulse font-bold text-center mt-10">読み込み中...⏳</div>;

  return (
    // Tailwind CSSで装飾！(classNameの中に書いているのがTailwindです)
    <main className="max-w-md mx-auto mt-10 bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <h1 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-2">マイ家計簿 (Next.js版✨)</h1>
      
      <ul className="space-y-4">
       {/* 古いmapは消して、新しいmapだけにする！ */}
        {data.map((record: any) => (
          <TransactionItem key={record.id} item={record} />
        ))}
      </ul>
    </main>
  );
}