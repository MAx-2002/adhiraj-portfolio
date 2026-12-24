# Connect Google Drive to the portfolio

## Set up once
1. Open https://script.google.com/create, delete what is there, paste all of `Code.gs` and save.
2. Choose `setup` next to Run and press **Run**. Allow access when Google asks. A folder called **Portfolio website** appears in your Drive.
3. **Deploy > New deployment > Web app**. Execute as **Me**, who has access **Anyone**. Press **Deploy** and copy the address ending in `/exec`.
4. Paste it into `DRIVE_URL` in `content.js` and commit.

## Every day
- Put a picture (JPG, PNG, WebP or GIF) in a folder. The file name becomes its title.
- Put videos in **Videos 16x9** or **Videos 9x16**.
- A new folder becomes a new filter button.
- Delete a file from the folder to take it off the site.
- To replace a design that came with the site, upload yours to the same folder with exactly the same title.

Everything in the **Portfolio website** folder can be seen by anyone, so keep private files elsewhere.
