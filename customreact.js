const reactElement1 = {
  type: "h1",
  props: {
    children: "Hello, Custom React!",
  },
};

const reactElement2 = {
  type: "a",
  props: {
    href: "https://www.samirrnepal.com.np",
    target: "_blank",
  },
  children: "Visit My Website",
};

const root = document.getElementById("root");

function render(element, container) {
  const domElement = document.createElement(element.type);

  if (element.type === "a") {
    domElement.setAttribute("href", element.props.href);
    domElement.setAttribute("target", element.props.target);
    domElement.textContent = element.children;
  } else {
    domElement.textContent = element.props.children;
  }

  container.appendChild(domElement);
}

render(reactElement1, root);
render(reactElement2, root);
