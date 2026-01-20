const paragraph= React.createElement("div",{},React.createElement("div",{},React.createElement("h1",{},"React nested element")));
console.log("paragraph:",paragraph);
const root= ReactDOM.createRoot(document.getElementById("root"));
console.log("root: ",root);
root.render(paragraph);





{/* <div>
<div>
<h1>React nested eleement</h1>
</div>
</div> */}