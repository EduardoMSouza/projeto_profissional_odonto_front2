import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    // Rotas públicas que não precisam de autenticação
    const publicPaths = ['/login', '/'];
    const { pathname } = request.nextUrl;

    // Se é uma rota pública, permite acesso
    if (publicPaths.includes(pathname)) {
        return NextResponse.next();
    }

    // Se é uma rota da API Next.js, permite acesso
    if (pathname.startsWith('/_next') || pathname.startsWith('/api')) {
        return NextResponse.next();
    }

    // Para outras rotas, o AuthContext cuida da proteção
    return NextResponse.next();
}

export const config = {
    matcher: [
        /*
         * Match all request paths except:
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         * - public files (public folder)
         */
        '/((?!_next/static|_next/image|favicon.ico|.*\\..*|public).*)',
    ],
};