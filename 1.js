//const { createElement } = require("react");

const element=React.createElement("h1",{id:"first",className:"Rahul",style:{backgroundColor:"blue",fontSize:"30px",color:"white"}},"Hello Coder Army");
const element2=React.createElement("h2",{id:"second",className:"Rahul",style:{backgroundColor:"blue",fontSize:"30px",color:"white"}},"Hello Coder Miya")
// const root=document.getElementById('root');

const divElement=React.createElement("div",{},[element,element2]);

//--->this is before 18 vrsion
//ReactDOM.render(element,root);


//************************************************************* */
//------------------------------------------>
//------------>this is after 18 version

const Reactroot=ReactDOM.createRoot(document.getElementById('root'));
//React root Container:is

// Reactroot.render(element);
// Reactroot.render(element2);

Reactroot.render(divElement);

//JSX

///div-->h1,h2


//CDN--> stands for "Content Delivery Network";