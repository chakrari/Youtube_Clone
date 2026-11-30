import { useRouteError } from "react-router-dom";

const Error = () => {
  const error = useRouteError();

  return (
    <div>
      <h1>OOPS!!!</h1>
      <h2>we are trying to fix it</h2>
      <h3>
        {error.status}:{error.statusText}
      </h3>
    </div>
  );
};

export default Error;
