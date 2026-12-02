# Akif Asyrani Portfolio

A simple personal portfolio with two projects: fake news detection research and Heritage Hub. Built with HTML, CSS and a small JavaScript file. No installation, build command, external fonts or paid hosting is required.

## Preview on your computer

Open `index.html` in a browser. Keep `styles.css`, `script.js` and the `assets` folder beside it. The files must remain together for the pictures, styling and resume link to work.

## Put it on GitHub Pages

These instructions are for the GitHub account `kifizi` and a website at **https://kifizi.github.io/**.

### 1. Extract the ZIP

Right-click `Akif_Portfolio_GitHub_Pages.zip`, choose **Extract All**, then open the extracted folder. Locate the folder containing `index.html`, `styles.css`, `script.js`, `README.md` and `assets`.

### 2. Create the repository

1. Sign in at https://github.com/kifizi.
2. Use the **+** menu at the top and select **New repository**.
3. Set the owner to **kifizi**.
4. Enter **kifizi.github.io** as the repository name. Use this exact name.
5. Choose **Public**. The website files and uploaded resume will be publicly accessible.
6. Turn **Add README** on so the repository has a `main` branch and a Code page.
7. Click **Create repository**.

If a repository named `kifizi.github.io` already exists, open it first and check its contents before replacing any files.

### 3. Upload the website files

1. In the repository's **Code** tab, select **Add file → Upload files**.
2. From the extracted folder, drag in **index.html**, **styles.css**, **script.js**, **README.md**, and the whole **assets** folder. Include **.nojekyll** if it is visible. This empty file is optional for this plain HTML site.
3. Upload the contents of the website folder. Do not upload the ZIP or place everything inside another folder in the repository.
4. Enter a commit message such as **Add portfolio website** and select **Commit changes** to save to `main`.

At the repository's top level you should see:

```text
index.html
styles.css
script.js
README.md
.nojekyll        (optional)
assets/
```

### 4. Enable GitHub Pages

1. Open the repository's **Settings** tab.
2. Select **Pages** in the left sidebar.
3. Under **Build and deployment → Source**, select **Deploy from a branch**.
4. Select the **main** branch and **/(root)** folder.
5. Click **Save**.
6. Wait for GitHub to publish. This may take up to 10 minutes. Refresh the Pages settings and use **Visit site** when available.

Your website address will be **https://kifizi.github.io/** once deployment succeeds. This address is reserved by the repository naming convention, but the website is not live merely because these files have been prepared.

### 5. Add it to your resume

After the live page works on your phone and computer, add this beside your LinkedIn link:

**Portfolio: https://kifizi.github.io/**

Open the live site and check each project image, Research details, email, LinkedIn, GitHub and the resume PDF before sharing it in applications.

## Updating the site later

- **Text and project details:** edit `index.html`, then upload the changed file to GitHub and commit it. You can also use GitHub's pencil icon to edit the file directly.
- **Colours, fonts and spacing:** edit `styles.css`.
- **Resume:** replace `assets/Akif_Asyrani_Resume.pdf` with your newer PDF, keeping that filename. Upload it inside the repository's `assets` folder, not at the top level.
- **Screenshots:** replace the relevant files in `assets`, or add new files and update their paths in `index.html`.
- GitHub Pages republishes after changes are committed to the configured branch. Refresh after the deployment finishes.

## What is included

- A public copy of the resume in `assets/Akif_Asyrani_Resume.pdf`, with email and LinkedIn for contact.
- FYP model-comparison figure extracted from page 29 of the supplied final-year report.
- Research results transcribed from Table 4.1 of that report. They describe the reported held-out test performance and have not been independently rerun.
- Actual Pearl Diving and Al Falaj development captures and a Gahwa serving-scene capture from the project's Hub gallery.
- A keyboard-accessible image viewer, native expandable research details and a text alternative to the FYP chart.

The full FYP report, raw datasets, game source code, Android builds and local development notes are not included in the upload folder. The GitHub link goes to the profile because no public project repositories were supplied.

No analytics, tracking scripts, login, backend or contact form is configured. The email link opens the visitor's email app.

## If something does not look right

- **404 page:** check the repository name, Pages source, `main` branch, `/(root)` folder and the presence of `index.html` at the top level. Check the Actions tab for the deployment result.
- **Missing images or styling:** confirm `assets`, `styles.css` and `script.js` were uploaded beside `index.html`. Filenames and letter case must match.
- **Old content:** check that deployment finished, then try a hard refresh or a private browsing window.

## Official GitHub instructions

- Quickstart: https://docs.github.com/en/pages/quickstart
- Creating a Pages site: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

Instructions checked on 2 December 2026.
