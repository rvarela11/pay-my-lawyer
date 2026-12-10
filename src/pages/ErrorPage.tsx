import { isRouteErrorResponse, useRouteError } from 'react-router';

export const ErrorPage = () => {
  const error = useRouteError();
  const message = getErrorMessage(error);

  return (
    <section>
      <h1>Something went wrong</h1>
      <p>{message}</p>
    </section>
  );
};

// A route error response shows its status; a thrown Error its message.
const getErrorMessage = (error: unknown) => {
  if (isRouteErrorResponse(error)) {
    return `${error.status} ${error.statusText}`;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'Unknown error';
};
