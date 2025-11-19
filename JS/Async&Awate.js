//Async and await

function wait(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

async function BookTicket() {
    try {
        const app = "BM";
        if (app === "BM") {
            console.log("1. Open BM");
        } else {
            throw new Error("1. App is not BMS");
        }

        await wait(1000);
        console.log("2. search movies");

        await wait(2000);
        console.log("3. select time");

        await wait(3000);
        console.log("4. select seat");

        await wait(1000);
        console.log("5. book ticket");
    } catch (e) {
        console.error(e.message);
    }

    finally {
        console.log("6. thank you for using our app");
    }
}
BookTicket();

function wait(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

async function  CofeeMake() {
    try {
        const make = "yes";
        if (make === "yes") {
            console.log("1 boil water");
        } else {
            throw new Error("now ingredient is not available plese visit next time");
        }

        await wait(2000);
        console.log("2 add coffee powder");
        await wait(2000);
        console.log("3 add sugar");
        await wait(3000);
        console.log("4 pour water");
    } catch (even) {
        console.error(even.message);
    } finally {
        console.log("thank you");
    }
}
CofeeMake();