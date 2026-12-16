import Greeting from "./components/Greeting";
import Button from "./components/Button";
import Status from "./components/Status";
import Container from "./layouts/Container";
import Posts from "./components/Posts";

const App = () => {
  return (
    <Container style={{ maxWidth: "600px", margin: "0 auto" }}>
      {/* Greeting */}
      <Greeting name="Jorge" />

      {/* Button */}
      <Button label="Button" colour="green" />

      {/* Status */}
      <Status status="success" />
      <Status status="loading" />
      <Status status="error" />

      {/* Posts */}
      <Posts />
    </Container>
  );
};

export default App;
