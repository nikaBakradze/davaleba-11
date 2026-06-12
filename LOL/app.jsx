import Heading from './H1';
import InputField from './input';
import Paragraph from './paragraph';

const App = () => {
  const str = "გამარჯობა!";
  const number = 2026;
  const arr = ["ესპანეთი", "არგენტინა", "ბრაზილია"];
  const fnc = () => "ფუნქცია";
  const obj = { name: "ნიკა", age: 18 };

  return (
    <div>
      <Heading />
      <InputField />
      <Paragraph />

      <h2>მონაცემები:</h2>
      <p>სტრინგი: {str}</p>
      <p>რიცხვი: {number}</p>
      <p>მასივი: {arr.join(", ")}</p>
      <p>ფუნქცია: {fnc()}</p>
      <p>ობიექტი: {JSON.stringify(obj)}</p>
    </div>
  );
};

export default App;
