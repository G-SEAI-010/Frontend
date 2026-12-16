// components/Alert.tsx
// This component should receive `message` (string) and possible alert are "info", "warn","error"
// If the application is in development mode, output the message to the console as well using the appropriate method

type AlertProps = {
  message: string;
  type: "info" | "warn" | "error";
};

const Alert = ({ message, type }: AlertProps) => {
  if (import.meta.env.DEV) {
    console.log(type, message);

    switch (type) {
      case "info":
        console.info(message);
        break;
      case "warn":
        console.warn(message);
        break;
      case "error":
        console.error(message);
        break;
    }
  }

  return <div className={`alert ${type}`}>{message}</div>;
};

export default Alert;
