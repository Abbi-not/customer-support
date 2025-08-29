import { GetServerSidePropsContext, GetServerSidePropsResult } from "next";
import { getSession } from "next-auth/react";

/**
 * @typedef {Object} SessionProps
 * @property {*} session
 */

export async function requireAuth(
  context,
  allowedRoles = []
) {
  const session = await getSession(context);

  // Not logged in → redirect to signin
  if (!session) {
    return {
      redirect: {
        destination: "/auth/signin",
        permanent: false
      }
    };
  }

  // Logged in but role not allowed → redirect to unauthorized page
  if (allowedRoles.length && !allowedRoles.includes(session.user.role)) {
    return {
      redirect: {
        destination: "/unauthorized",
        permanent: false
      }
    };
  }

  // Authenticated and allowed → pass session as props
  return { props: { session } };
}
