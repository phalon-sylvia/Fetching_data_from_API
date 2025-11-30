// Asynchronously fetches user data and displays it in the #api-data element.
async function fetchUserData() {
	const apiUrl = 'https://jsonplaceholder.typicode.com/users';
	const dataContainer = document.getElementById('api-data');

	// Ensure the container exists before trying to update it
	if (!dataContainer) {
		console.error('No element with id "api-data" found in the DOM.');
		return;
	}

	// Ensure the container is accessible to screen readers when content updates
	dataContainer.setAttribute('aria-live', 'polite');

	try {
		const response = await fetch(apiUrl);
		if (!response.ok) {
			throw new Error(`HTTP error! status: ${response.status}`);
		}
		const users = await response.json();

		// Clear any existing content (for example, the loading message)
		dataContainer.innerHTML = '';

		if (!Array.isArray(users) || users.length === 0) {
			dataContainer.textContent = 'No users found.';
			return;
		}

		const userList = document.createElement('ul');
		users.forEach(user => {
			const li = document.createElement('li');
			li.textContent = user.name;
			userList.appendChild(li);
		});

		dataContainer.appendChild(userList);
	} catch (error) {
		// Clear the loading message and show a friendly error
		dataContainer.innerHTML = '';
		dataContainer.textContent = 'Failed to load user data.';
		console.error('Error fetching users:', error);
	}
}

// Run fetchUserData once the DOM is fully loaded
document.addEventListener('DOMContentLoaded', fetchUserData);

