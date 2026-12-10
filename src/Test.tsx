const Test = () => {
  const nome = "Emerson";
  const h1ClassName = "text-3xl font-bold underline";

  return (
    <>
      <h1 className={h1ClassName}>This is a test component</h1>
      <p>
        O nome é {nome} {"Leite"}
      </p>
    </>
  );
};

export default Test;
