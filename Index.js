async function Currency() {
  const InputOne = parseFloat(document.getElementById("CurrencyFrom").value);
  const From = document.getElementById("from").value;
  const To = document.getElementById("to").value;


  try {
    const url = `https://api.frankfurter.dev/v1/latest?base=${From}&symbols=${To}`;
    const res = await fetch(url);
    const data = await res.json();

    const rate = data.rates[To];
    const result = InputOne * rate;

    document.getElementById("CurrencyTo").value = result.toFixed(2);

}catch(err){
    document.getElementById("CurrencyTo").innerHTML = "Error"
}
}

document.getElementById("CurrencyFrom").addEventListener("keydown", function(SuperEnter){
  if(SuperEnter.key === "Enter")
    Currency();
})
