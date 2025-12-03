function loginAs(role) {
  if (role === "student") {
      window.location.href = "student.html";
  } 
  else if (role === "driver") {
      window.location.href = "driver.html";
  } 
  else if (role === "faculty") {
      window.location.href = "faculty.html";
  }
}
