import {NextResponse, NextRequest} from 'next/server';

export function proxy( req: NextRequest ){
  const {pathname, origin} = req.nextUrl;

  if( pathname !== pathname.toLowerCase()) {
    return NextResponse.redirect( new URL( origin + pathname.toLowerCase() + req.nextUrl.search ));
  }

  return NextResponse.next();
}

// Never lowercase Next's own asset URLs: dev chunk names keep source-file casing
// (e.g. app_HomePageClient_tsx_*.js), and redirecting them breaks hydration.
export const config = {
  matcher: ['/((?!_next/).*)'],
};
