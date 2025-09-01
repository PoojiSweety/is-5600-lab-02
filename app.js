document.addEventListener('DOMContentLoaded', () => {
  const stocksData = JSON.parse(stockContent);
  const userData = JSON.parse(userContent);

  // Initial render of user list
  generateUserList(userData, stocksData);

  const saveButton = document.querySelector('#saveButton');
  const deleteButton = document.querySelector('#deleteButton');

  // Save edits to user info
  saveButton.addEventListener('click', (e) => {
    e.preventDefault();
    const id = document.querySelector('#userID').value.trim();
    if (!id) {
      alert('Please select a user to save.');
      return;
    }
    const userIndex = userData.findIndex(u => u.id == id);
    if (userIndex === -1) {
      alert('User not found.');
      return;
    }

    // Update user data
    userData[userIndex].user.firstname = document.querySelector('#firstname').value.trim();
    userData[userIndex].user.lastname = document.querySelector('#lastname').value.trim();
    userData[userIndex].user.address = document.querySelector('#address').value.trim();
    userData[userIndex].user.city = document.querySelector('#city').value.trim();
    userData[userIndex].user.email = document.querySelector('#email').value.trim();

    // Refresh UI to reflect changes
    populateForm(userData[userIndex]);
    generateUserList(userData, stocksData);
    alert('User information saved.');
  });

  // Delete user handler
  deleteButton.addEventListener('click', (e) => {
    e.preventDefault();
    const id = document.querySelector('#userID').value.trim();
    if (!id) {
      alert('Please select a user to delete.');
      return;
    }
    const userIndex = userData.findIndex(u => u.id == id);
    if (userIndex === -1) {
      alert('User not found.');
      return;
    }
    userData.splice(userIndex, 1);
    clearForm();
    clearPortfolio();
    clearStockInfo();
    generateUserList(userData, stocksData);
    alert('User deleted.');
  });

  // Helper functions

  function clearForm() {
    document.querySelector('#userID').value = '';
    document.querySelector('#firstname').value = '';
    document.querySelector('#lastname').value = '';
    document.querySelector('#address').value = '';
    document.querySelector('#city').value = '';
    document.querySelector('#email').value = '';
  }

  function clearPortfolio() {
    document.querySelector('.portfolio-list').innerHTML = '';
  }

  function clearStockInfo() {
    document.querySelector('#stockName').textContent = '';
    document.querySelector('#stockSector').textContent = '';
    document.querySelector('#stockIndustry').textContent = '';
    document.querySelector('#stockAddress').textContent = '';
    document.querySelector('#logo').src = '';
  }

  // Generate user list and attach click event
  function generateUserList(users, stocks) {
    const userList = document.querySelector('.user-list');
    userList.innerHTML = ''; // Clear old list

    users.forEach(({ user, id }) => {
      const li = document.createElement('li');
      li.textContent = `${user.lastname}, ${user.firstname}`;
      li.id = id;
      userList.appendChild(li);
    });

    // Handler for clicking on a user
    userList.onclick = (e) => {
      if (e.target.tagName === 'LI') {
        handleUserListClick(e.target.id, users, stocks);
      }
    };
  }

  // On selecting a user: populate form and show portfolio
  function handleUserListClick(userId, users, stocks) {
    const user = users.find(u => u.id == userId);
    if (!user) return;
    populateForm(user);
    renderPortfolio(user, stocks);
    clearStockInfo();
  }

  // Populate user form with data
  function populateForm(data) {
    document.querySelector('#userID').value = data.id;
    document.querySelector('#firstname').value = data.user.firstname;
    document.querySelector('#lastname').value = data.user.lastname;
    document.querySelector('#address').value = data.user.address;
    document.querySelector('#city').value = data.user.city;
    document.querySelector('#email').value = data.user.email;
  }

  // Render user's stock portfolio with View button
  function renderPortfolio(user, stocks) {
    const portfolioContainer = document.querySelector('.portfolio-list');
    portfolioContainer.innerHTML = ''; // Clear old

    user.portfolio.forEach(({ symbol, owned }) => {
      const container = document.createElement('div');
      container.className = 'portfolio-item';

      const symbolEl = document.createElement('p');
      symbolEl.textContent = symbol;

      const ownedEl = document.createElement('p');
      ownedEl.textContent = owned;

      const viewBtn = document.createElement('button');
      viewBtn.textContent = 'View';
      viewBtn.id = symbol;

      viewBtn.onclick = () => {
        viewStock(symbol, stocks);
      };

      container.appendChild(symbolEl);
      container.appendChild(ownedEl);
      container.appendChild(viewBtn);
      portfolioContainer.appendChild(container);
    });
  }

  // Display stock details when View clicked
  function viewStock(symbol, stocks) {
    const stock = stocks.find(s => s.symbol === symbol);
    if (!stock) return;

    document.querySelector('#stockName').textContent = stock.name;
    document.querySelector('#stockSector').textContent = stock.sector;
    document.querySelector('#stockIndustry').textContent = stock.subIndustry;
    document.querySelector('#stockAddress').textContent = stock.address;
    document.querySelector('#logo').src = `logos/${symbol}.svg`;
  }
});
