# QA automation test task

This is my solution to the Limestone Digital test task. It is a Playwright and TypeScript framework that tests [SauceDemo](https://www.saucedemo.com/) through the browser and [JSONPlaceholder](https://jsonplaceholder.typicode.com/) through its API. A Postman collection and two SQL queries come with it. All three parts are finished.

## How I understood the task

The task asks for a checkout test, a few API tests, a Postman collection and two SQL queries. As I read it, the harder part is deciding what to do when a system does not behave the way you expect. One user is broken on purpose, and the API says it created a post that it never saves. In both cases it is easy to write a test that is green and tells you nothing.

So for each part I asked what a failing test should tell the team. The checkout test should fail when the money is wrong. A known defect should stay visible until someone fixes it. The API test should describe what the service really does. I kept the suite small so that every test has a reason to be there, and the decisions behind it are written down below.

## How to install and run

You need Node.js 20 or newer.

```bash
npm ci
npx playwright install chromium
cp .env.example .env
npm test
```

A healthy run ends with `12 passed`. Two lines have an `x` next to them. Those are the known defects, which are expected to fail, and I explain them below.

To run less than the full suite, use any of these.

```bash
npx playwright test -g "POST /posts"          # a single test
npx playwright test --project=ui-problem      # checkout as problem_user
npm run test:ui
npm run test:api
```

## How to open the report

```bash
npm run report
```

Open a test marked as a known defect to see its number, a short description and the step where it stopped.

## Postman and SQL

Import both files from the `postman` folder into Postman, choose the JSONPlaceholder environment and run the collection in order. You can also run it from the command line with `npm run postman`. The queries are in `sql/queries.sql`, with the number of rows each one should return.

## Design decisions

I wanted a change on the website to mean a change in one place. The tests read like the steps a person takes, the page objects know where the buttons are, and the API client knows the addresses. Each user signs in once, and the same checkout test runs for both users.

I did not skip `problem_user`, because a skipped test tells you nothing, and a test that is always red teaches people to ignore red. It runs every time and is expected to fail, with the defect number in the report. When the defect is fixed, the build goes red until someone removes the exception.

JSONPlaceholder answers 201 to a new post but never saves it, so I test what it really does. The test expects 201 with my data, then 404 when it reads the post back. With a real backend, that last check becomes 200 with the same data.

From the optional list I did the login tests and one test that starts with a filled cart. I skipped CI, tags and a data factory, because they tell us little at this size.

With 500 tests and five engineers, I would add CI that splits the run across machines, a smoke run on every pull request, an owner for every folder and known defect, and a lint rule that keeps selectors out of the tests. SauceDemo sessions last 10 minutes, so each worker would sign in for itself.

## More detail on three of the tests

The checkout test notes the prices on the product page and does its own sum in cents. If it took the prices from the overview page, it would only show that the page agrees with itself.

For `problem_user`, I declare the defect just before the step that breaks, so a problem earlier on, in the login or the cart, still fails the build. The weak spot is that any failure after that point counts as the known one.

I care about this part because I think a failing test should always be visible to the person working on the code. It is the reason I started building my own tool, QA Intelligence, which points out failing and flaky tests, among other things. It is not part of this repository, because the task does not need it, but I am happy to show it.

The POST test also reads a post that already exists. That shows that reading works, so the 404 means "not saved".

## A defect I did not expect

The task says `problem_user` is broken, but `standard_user` has a problem too. I tried all 15 pairs of products to check my tax assumption, and two pairs show an item total that is not rounded. Bike Light with Fleece Jacket shows `$59.980000000000004`, and Fleece Jacket with Onesie shows `$57.980000000000004`. The other 13 pairs add up correctly.

I recorded it as KD-002 and gave it its own small test, so the main checkout test stays about whether the sums are right. That test puts the two products straight into the cart, because clicking through the shop again would prove nothing new.

## How I know the tests can fail

A passing test is only useful if it can also fail, so I broke things on purpose in a separate copy. Changing the tax rate to 7% fails the checkout test. Adding a field that does not exist to the user schema fails both contract tests, and the message names the field. Breaking the `problem_user` run before its known defect is reported as a real failure, and giving that run a working account fails with "Expected to fail, but passed". When the `problem_user` login is broken, the `standard_user` tests still run and pass.

I did the same with Postman. A missing field fails the schema check, and a request that does not say which status it expects fails too. I compared both SQL results with totals worked out separately from the raw tables, and they match.

## Assumptions

SauceDemo does not say how it calculates tax. I take it as 8% of the item total, rounded to the cent, which fits every pair whose total is displayed properly. The rate is one constant in `src/data/checkout.ts`.

I read "go to the checkout overview" as stopping there, so no test places an order.

KD-001 and KD-002 stand in for real ticket numbers. KD-001 is the `problem_user` defect, where the last name you type replaces the first name and checkout stops with "Last Name is required". That user also cannot add three of the six products to the cart, so the test uses two products that do work.

The user contract allows extra fields, because a new field does not break anyone who already uses the API. A missing or empty field does.

The accounts in `.env.example` are the public ones from SauceDemo's login page. Real passwords would come from a secret store.

In the SQL, the value of an order uses the current product price, because the database does not keep the price from the day of the order.

I test in Chromium only, since the task does not ask for other browsers. Both websites are public, so the suite fails if one of them is down. On a local run the UI tests have no retries, so unstable tests stay visible.

The API tests get one retry, because JSONPlaceholder is sometimes very slow to answer a POST. Two of my test runs timed out on it. When I measured it separately, one of 217 POST requests took 3.6 seconds, while a typical one took 0.2. A test that needs the retry is reported as flaky, so it does not hide behind a normal pass.

Each API request also has a limit of 10 seconds. This is a maximum and not a fixed wait. The test moves on as soon as the answer arrives, usually in well under a second, and the limit only stops a request that hangs. There are no fixed waits anywhere in this project.

The config prefers IPv4, because IPv6 is broken on my network and that added five seconds to each API test.
