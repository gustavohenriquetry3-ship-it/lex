function toggleMode() {
  const body = document.body
  if (body.classList.contains("Light")) {
    body.classList.remove("Light")
  } else {
    body.classList.add("Light")
  }
}
