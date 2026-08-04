# IP NOC Engineer Website

## Fastest method — no server required

Double-click `open_website.bat` or `index.html`.

## Run on localhost

Double-click `start_server.bat` and keep the black Command Prompt window open.
Then browse to:

http://127.0.0.1:8000

The launcher checks both `py` and `python`. If Python is missing or the server fails, it automatically opens the website in offline mode.

## ERR_CONNECTION_REFUSED

This means no program is listening on localhost port 8000. Usually the Command Prompt window was closed, Python is not installed, or the server command failed. Run `start_server.bat` and keep its window open, or use `open_website.bat`.
