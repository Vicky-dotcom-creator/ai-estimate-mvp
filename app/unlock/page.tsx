'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function UnlockPage() {
  const router = useRouter();

  useEffect(() => {
    // 把使用次數設為超大負數，直接解鎖無限次使用
    localStorage.setItem('ai_usage_count', '-999999'); 
    alert('🎉 恭喜！已成功開通無限版權限！');
    router.push('/estimate'); // 自動跳回估價頁面
  }, [router]);

  return (
    <div style={{ padding: '50px', textAlign: 'center' }}>
      <h2>正在為您開通 VIP 權限中...</h2>
    </div>
  );
}