let user_id = null;
let user_name = null;
let today = new Date();


let todayDate = today.getFullYear() + "-" +
  String(today.getMonth() + 1).padStart(2, '0') + "-" + //we add 1 in month because in js month starts from 0 to 11
  String(today.getDate()).padStart(2, '0');//padStart is used to add leading zero if the month or date is less than 10. For example, if the month is 5, it will be converted to 05.
//2 in the above code is used to convert the month and date to 2 digits. For example, if the month is 5, it will be converted to 05.

function deleteTransaction(T_ID){
 
    axios.get("https://codingshika.com/APP/EXP/transaction_list.php?T_ID=" + T_ID)
    .then(response => {
        if (response.data.posts.status == "200") {
            alert("Transaction Deleted Successfully");
            window.location.reload();
        } else {
            alert("Transaction Deletion Failed");
        }
    });
}
function row_update(response,i){
  rows += `
                       
                        <tr>
                            <td>${response.data.posts.post[i]["DATE"]}</td>
                            <td>${response.data.posts.post[i]["NOTE"]}</td>
                            <td>${response.data.posts.post[i]["DEBIT"]}</td>
                            <td>${response.data.posts.post[i]["CREDIT"]}</td>
                            <td>${response.data.posts.post[i]["CLBAL"]}</td>
                            <td><button class="btn btn-danger" onclick="deleteTransaction(${response.data.posts.post[i]["T_ID"]})">Delete</button></td>
                        </tr>
                    `;
}
function getdata() {
  let total_credit = 0;
  let total_debit = 0;
  user_id = localStorage.getItem("user_id"); //user id must be in global scope so that it can be used in other functions like credit and debit
  user_name = localStorage.getItem("user_name");
  document.getElementById("user_name").innerHTML = user_name;
  document.getElementById("user_id").innerHTML = user_id;

  axios
    .get("https://codingshika.com/APP/EXP/opbal_list.php?uid=" + user_id)
    .then((response) => {
      document.getElementById("balance").innerHTML =
        response.data.posts.post[0]["OPBAL"];
    });
  axios
    .get("https://codingshika.com/APP/EXP/transaction_list.php?uid=" + user_id)
    .then((response) => {
      let rows = "";
      let l = response.data.posts.post.length;
      for (let i = 0; i < l; i++) {
        
        total_credit =
          total_credit + Number(response.data.posts.post[i]["CREDIT"]);
        total_debit =
          total_debit + Number(response.data.posts.post[i]["DEBIT"]);
           rows += `
                       
                        <tr>
                            <td>${response.data.posts.post[i]["DATE"]}</td>
                            <td>${response.data.posts.post[i]["NOTE"]}</td>
                            <td>${response.data.posts.post[i]["DEBIT"]}</td>
                            <td>${response.data.posts.post[i]["CREDIT"]}</td>
                            <td>${response.data.posts.post[i]["CLBAL"]}</td>
                            <td><button class="btn btn-danger" onclick="deleteTransaction(${response.data.posts.post[i]["T_ID"]})">Delete</button></td>
                        </tr>
                    `;
      }
      document.getElementById("total_credit_title").innerText="Total Credit";
      document.getElementById("total_debit_title").innerText="Total Debit";
      document.getElementById("table_data").innerHTML = rows;
      document.getElementById("total_credit").innerHTML = "+ ₹ " + total_credit;
      document.getElementById("total_debit").innerHTML = "- ₹ " + total_debit;
    });

  //don't use relode function here because it will cause infinite loop of reloads and the page will never load properly. Instead, you can update the table data directly after credit or debit operation.
}

function credit() {
  let date = document.getElementById("date").value;
  let credit_amount = document.getElementById("credit_amount").value;
  let description = document.getElementById("description").value;

  axios
    .post("https://codingshika.com/APP/EXP/insert_credit.php", null, {
      params: {
        uid: user_id,
        date: date,
        note: description,
        debit: 0,
        credit: credit_amount,
      },
    })
    .then((response) => {
      if (response.data.posts.status == "200") {
        alert("Credit Successful");
      } else {
        alert("Credit failed");
      }
    });
  if (response.data.posts.status == "200") {
    window.location.reload();
  }
}

function debit() {
  let date = document.getElementById("debit_date").value;
  let debit_amount = document.getElementById("debit_amount").value;
  let description = document.getElementById("debit_description").value;

  axios.post("https://codingshika.com/APP/EXP/insert_debit.php", null, {
    params: {
      uid: user_id,
      date: date,
      note: description,
      debit: debit_amount,
      credit: 0,
    },
  })
    .then((response) => {
      if (response.data.posts.status == "200") {
        alert("Debit Successful");
      } else {
        alert("Debit failed");
      }
    });
}

function daily_expence() {
  let total_credit = 0;
  let total_debit = 0;
  axios
    .get("https://codingshika.com/APP/EXP/transaction_list.php?uid=" + user_id)
    .then((response) => {
      let rows = "";
      let l = response.data.posts.post.length;

      for (let i = 0; i < l; i++) {
        if (response.data.posts.post[i]["DATE"] == todayDate) {
          total_credit = total_credit + Number(response.data.posts.post[i]["CREDIT"]);
          total_debit = total_debit + Number(response.data.posts.post[i]["DEBIT"]);

          rows += `
                       
                        <tr>
                            <td>${response.data.posts.post[i]["DATE"]}</td>
                            <td>${response.data.posts.post[i]["NOTE"]}</td>
                            <td>${response.data.posts.post[i]["DEBIT"]}</td>
                            <td>${response.data.posts.post[i]["CREDIT"]}</td>
                            <td>${response.data.posts.post[i]["CLBAL"]}</td>
                            <td><button class="btn btn-danger" onclick="deleteTransaction(${response.data.posts.post[i]["ID"]})">Delete</button></td>
                        </tr>
                    `;
        }
      }
      document.getElementById("total_credit_title").innerText="Today's Income";
      document.getElementById("total_debit_title").innerText="Today's Expenses";
      document.getElementById("table_data").innerHTML = rows;
      document.getElementById("total_credit").innerHTML = "+ ₹ " + total_credit;
      document.getElementById("total_debit").innerHTML = "- ₹ " + total_debit;
    });
}

function date_calculation(n) {
  let dates_for_transaction_history = "";
  let today = new Date();//Fri Nov 06 2026 07:55:43 GMT+0530 (India Standard Time)
  for (let i = 0; i < n; i++) {
    let date = new Date(today);//Fri Nov 06 2026 07:56:40 GMT+0530 (India Standard Time) what if we use today instead of new Date(today) then the date will be changed in the next iteration and we will get wrong dates. So we need to create a new date object for each iteration.
    date.setDate(today.getDate() - i);//date.setDate() method is used to set the date of the month for a specified date according to local time. It takes an integer value as an argument which represents the day of the month. If the value is greater than the number of days in the month, it will increment the month accordingly. For example, if we set the date to 32, it will increment the month by 1 and set the date to 1. Similarly, if we set the date to -1, it will decrement the month by 1 and set the date to 30 (or 31 depending on the month). In our case, we are subtracting i from today's date to get the last 30 days.
    let formattedDate = date.getFullYear() + "-" +
      String(date.getMonth() + 1).padStart(2, '0') + "-" +
      String(date.getDate()).padStart(2, '0');
    dates_for_transaction_history += formattedDate + ",";
  }
  return dates_for_transaction_history.slice(0, -1); // remove the last comma
}


function monthly_expence() {
  let total_credit = 0;
  let total_debit = 0;
  axios
    .get("https://codingshika.com/APP/EXP/transaction_list.php?uid=" + user_id)
    .then((response) => {
      let rows = "";
      let l = response.data.posts.post.length;

      for (let i = 0; i < l; i++) {

        if (date_calculation(30).includes(response.data.posts.post[i]["DATE"])) {

          total_credit = total_credit + Number(response.data.posts.post[i]["CREDIT"]);
          total_debit = total_debit + Number(response.data.posts.post[i]["DEBIT"]);

          rows += `
                       
                        <tr>
                            <td>${response.data.posts.post[i]["DATE"]}</td>
                            <td>${response.data.posts.post[i]["NOTE"]}</td>
                            <td>${response.data.posts.post[i]["DEBIT"]}</td>
                            <td>${response.data.posts.post[i]["CREDIT"]}</td>
                            <td>${response.data.posts.post[i]["CLBAL"]}</td>
                            <td><button class="btn btn-danger" onclick="deleteTransaction(${response.data.posts.post[i]["ID"]})">Delete</button></td>
                        </tr>
                    `;
        }
      }
      document.getElementById("total_credit_title").innerText="Monthly Income";
      document.getElementById("total_debit_title").innerText="Monthly Expenses";
      document.getElementById("table_data").innerHTML = rows;
      document.getElementById("total_credit").innerHTML = "+ ₹ " + total_credit;
      document.getElementById("total_debit").innerHTML = "- ₹ " + total_debit;
    });
}
function weekly_expence() {
  let total_credit = 0;
  let total_debit = 0;
  axios
    .get("https://codingshika.com/APP/EXP/transaction_list.php?uid=" + user_id)
    .then((response) => {
      let rows = "";
      let l = response.data.posts.post.length;

      for (let i = 0; i < l; i++) {

        if (date_calculation(7).includes(response.data.posts.post[i]["DATE"])) {

          total_credit = total_credit + Number(response.data.posts.post[i]["CREDIT"]);
          total_debit = total_debit + Number(response.data.posts.post[i]["DEBIT"]);

          rows += `
                       
                        <tr>
                            <td>${response.data.posts.post[i]["DATE"]}</td>
                            <td>${response.data.posts.post[i]["NOTE"]}</td>
                            <td>${response.data.posts.post[i]["DEBIT"]}</td>
                            <td>${response.data.posts.post[i]["CREDIT"]}</td>
                            <td>${response.data.posts.post[i]["CLBAL"]}</td>
                            <td><button class="btn btn-danger" onclick="deleteTransaction(${response.data.posts.post[i]["ID"]})">Delete</button></td>
                        </tr>
                    `;
        }
      }
      document.getElementById("total_credit_title").innerText="Weekly Income";
      document.getElementById("total_debit_title").innerText="Weekly Expenses";
      document.getElementById("table_data").innerHTML = rows;
      document.getElementById("total_credit").innerHTML = "+ ₹ " + total_credit;
      document.getElementById("total_debit").innerHTML = "- ₹ " + total_debit;
    });
}
function View_expence() {
  getdata()
}
function logout() {
  localStorage.removeItem("user_id");
  localStorage.removeItem("user_name");
  window.location.href = "index.html";
}

//don't use relode function here because it will cause infinite loop of reloads and the page will never load properly. Instead, you can update the table data directly after credit or debit operation.
