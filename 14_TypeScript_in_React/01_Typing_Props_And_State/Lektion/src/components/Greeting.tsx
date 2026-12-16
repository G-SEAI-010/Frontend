type GreetingProps = {
  name: string;
};

const Greeting = ({ name }: GreetingProps) => {
  console.log(name);

  return <p>Hello, {name.toUpperCase()}</p>;
};

export default Greeting;
