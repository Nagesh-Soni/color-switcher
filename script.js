const buttons = document.querySelectorAll(".button");
const text = document.querySelector("h2");
// const body = document.querySelector("body");

buttons.forEach((button) => {
  button.addEventListener("mouseover", function (even) {
    colorId = even.target.id;
    switch (colorId) {
      case "gray":
        document.body.style.background = "linear-gradient(135deg, gray, black)";
        text.style.color = "white";
        break;
      case "purple":
        document.body.style.background =
          "linear-gradient(135deg, rgb(88, 6, 228), rgb(103, 7, 222))";
        text.style.color = "black";
        break;
      case "blue":
        document.body.style.background = "linear-gradient(135deg, blue, cyan)";
        break;
      case "yello":
        document.body.style.background =
          "linear-gradient(135deg, rgb(122, 122, 4), rgba(186, 147, 75, 0.708))";
        break;
      case "green":
        document.body.style.background =
          "linear-gradient(135deg, rgb(2, 120, 27), rgb(8, 237, 107))";
        break;
      default:
        document.body.style.background = "white";
    }
  });
});
