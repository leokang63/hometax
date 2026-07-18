import type { LucideIcon } from 'lucide-react';
export type Service = { title: string; description: string; icon: LucideIcon; path: string; color: string };
export type Notice = { id: number; title: string; category: string; date: string; views: number; content: string };
export type TaxItem = { name: string; period: string; status: '신고 가능' | '신고 예정'; due: string; description: string };
export type Payment = { id: string; name: string; amount: number; due: string; status: '납부 대기' | '납부 완료'; paidAt?: string };
export type Certificate = { id: string; name: string; description: string; issued: string };
export type NavItem = { label: string; path: string };
