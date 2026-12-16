// This component should receive a `name` string prop, if no name is passed, render 'Hello Stranger'
// const Greeting = ({ name = 'Stranger' }: { name?: string }) => {
//   return <h1>Hello, {name}!</h1>;
// };

type GreetingProps = {
  name?: string;
};

const Greeting = ({ name }: GreetingProps) => {
  return <h1>Hello, {name || "Stranger"}!</h1>;
};

export default Greeting;
