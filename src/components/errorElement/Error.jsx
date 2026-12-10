import { isRouteErrorResponse, useRouteError } from "react-router-dom";

export const Error = () => {
  const error = useRouteError();


  // OPGAVE
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error?.message || "Ukendt fejl";

  return <section>{message}</section>;
};
