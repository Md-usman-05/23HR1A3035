const { Log, setToken } = require("./index");

setToken("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJtZHVzbWFubWQyMDA1QGdtYWlsLmNvbSIsImV4cCI6MTc4MjU0NjAwMCwiaWF0IjoxNzgyNTQ1MTAwLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiMzMwYWRkNDAtNDUzZi00ZGE4LWEwNjYtMjdlNWY1ODRjNjAyIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoibWQgdXNtYW4iLCJzdWIiOiI4N2ZjZGQxZC0zNjhhLTRlMDItYTc2Yy0yNWIyNjE1OWYzMTUifSwiZW1haWwiOiJtZHVzbWFubWQyMDA1QGdtYWlsLmNvbSIsIm5hbWUiOiJtZCB1c21hbiIsInJvbGxObyI6IjIzaHIxYTMwMzUiLCJhY2Nlc3NDb2RlIjoiYVRreWJzIiwiY2xpZW50SUQiOiI4N2ZjZGQxZC0zNjhhLTRlMDItYTc2Yy0yNWIyNjE1OWYzMTUiLCJjbGllbnRTZWNyZXQiOiJTWk5IVW12ZFZValVydnJZIn0.3IQbtdWgZGvyhJSF48pRpU_awpquXoxFAM20TC5d4dQ");

async function main() {

    console.log("Program Started");

    const result = await Log(
        "backend",
        "info",
        "handler",
        "Testing logging middleware"
    );

    console.log(result);
}

main();