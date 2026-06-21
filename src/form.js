export function initializeFormEventListener() {
    const form = document.querySelector(".city-form");
    eventListenerAddItem(form);
}

function eventListenerAddItem(form) {
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        let data = Object.fromEntries(new FormData(form).entries());
        let location = data['location'];
        console.log(location);
    });
}