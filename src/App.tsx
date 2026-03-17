import Form from "./components/Form.tsx";
import Input from "./components/Input.tsx";
import Button from "./components/Button.tsx";

function App() {
  function handleSave(formData: unknown) {
    const extractedFormData = formData as { name: string; age: string };
    console.log(extractedFormData);
  }

  return (
    <main>
      <Form onSave={handleSave}>
        <Input type="text" label="Name" id="name" />
        <Input type="number" label="Age" id="age" />
        <p>
          <Button>Save</Button>
        </p>
      </Form>
    </main>
  );
}

export default App;
