import React from "react";
import Button from "./components/Button";
import Counter from "./components/Counter";
import Card from "./components/Card";
function App() {
return (
<div>
<h1>Selamat Datang!</h1>
<Button />
<Counter />
<br/>
<h1>Contoh Props di React</h1>
<Card title="NAMA" description="Muhammad Kevin" />
<Card title="NIM" description="2410501040" />
<Card title="KELAS" description="B" />
</div>
);
}
export default App;