function calcula() {
  const dobInput = document.getElementById("as").value;
  const result = document.getElementById("result");

  if (!dobInput) {
    result.innerHTML = `
      <div class="alert alert-warning" >
       Please enter your date of birth.
      </div>
    `;
    return;
  }

  const dob = new Date(dobInput);
  const today = new Date();

  let age = today.getFullYear() - dob.getFullYear();
  const monthDiff = today.getMonth() - dob.getMonth();
  const dayDiff = today.getDate() - dob.getDate();

  if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
    age--;
  }

 

  result.innerHTML = `
    <div class="alert alert-success" >
       You are <strong>${age}</strong> years<strong>${monthDiff}</strong> month <strong>${dayDiff} day old.</strong>  !
    </div>
  `;
}