const urlParts = window.location.pathname.split('/');
const email = urlParts[urlParts.length - 1];

const newActivity = document.querySelector('.activity-update');
const updateActivity = document.querySelector('.update-activity');

updateActivity.addEventListener('click', async function () {
    if (newActivity.value.length != 0) {
        const message = newActivity.value;
        const response = await fetch(`/add_activity/${email}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                message: message
            }),
        });
        if (response.ok) {
            location.reload();
        } else if (response.status == 401) {
            window.location.href = '/login';
        } else {
            alert('Something went wrong.');
            console.error(response.status);
        }
    }
});

const updateToken = document.querySelector('.token-update');
const updateTokenBtn = document.querySelector('.update-token-btn');

updateTokenBtn.addEventListener('click', async function () {
    if (updateToken.value.length != 0 && updateToken.value.match(/^\d+$/)) {
        const tokenVal = updateToken.value;
        const response = await fetch(`/update_tokens/${email}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                tokens: tokenVal
            }),
        });
        if (response.ok) {
            location.reload();
        } else if (response.status == 401) {
            window.location.href = '/login';
        } else {
            alert('Something went wrong.');
            console.error(response.status);
        }
    }
});

const unblockUsrBtn = document.querySelector('.unblock-btn');
const blockUsrBtn = document.querySelector('.block-btn');

if (unblockUsrBtn != null) {
    unblockUsrBtn.addEventListener('click', function () {
        callBlockRoute();
    });
}

if (blockUsrBtn != null) {
    blockUsrBtn.addEventListener('click', function () {
        callBlockRoute();
    });
}

async function callBlockRoute() {
    const response = await fetch(`/block_usr/${email}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
    });
    if (response.ok) {
        location.reload();
    } else if (response.status == 401) {
        window.location.href = '/login';
    } else {
        alert('Something went wrong.');
        console.error(response.status);
    }
}

const deleteUsrBtn = document.querySelector('.delete-usr-btn');

deleteUsrBtn.addEventListener('click', async function () {
    if (confirm("Are you sure you want to delete this user?")) {
        const response = await fetch(`/delete_usr/${email}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        if (response.ok) {
            window.location.href = '/';
        } else if (response.status == 401) {
            window.location.href = '/login';
        } else {
            alert('Something went wrong.');
            console.error(response.status);
        }
    }
});