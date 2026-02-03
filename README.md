## How to run 
### Setting up the DHT
```
grape --dp 20001 --aph 30001 --bn '127.0.0.1:20002'
grape --dp 20002 --aph 40001 --bn '127.0.0.1:20001'
```
### Run the server
```
npm run server
```
### Run all the clients you want
```
npm run client
```
## System in action
### (server | client1 | client2)
![system-in-action.gif](system-in-action.gif)

## Run the tests
```
npm run test
```
![test.png](test.png)