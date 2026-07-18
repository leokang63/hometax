import { Link } from 'react-router-dom';
export function NotFoundPage(): JSX.Element { return <div className="py-24 text-center"><p className="text-6xl font-bold text-brand-600">404</p><h1 className="mt-4 text-xl font-bold">페이지를 찾을 수 없습니다.</h1><Link className="btn-primary mt-6" to="/">홈으로 돌아가기</Link></div>; }
