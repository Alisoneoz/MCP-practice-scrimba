// import McpServer and zod for schema validation
import {McpServer} from "@modelcontextprotocol/sdk/server/mcp.js";
import {z} from "zod";

// create a new McpServer instance

const server = new McpServer({
    name: 'Weather Data Fetcher',
    version: '1.0.0'
}) 

// define a too;

server.tool(
    //Name the tool
    'trackPackage',
    //Short description of what the tool does
    'Tracks delivery status using tracking number',
    //Define the input schema for the tool using zod
    {
        trackingNumber: z.string().describe('Package tracking number')
    },
    // define async function that will run when the tool is called
    async ({trackingNumber})=>{
        // here is where we would be supposed to connect to a real API to fetch the package status, but for now we are just simulating it
        return {
            content:[
                {
                    type: 'text',
                    text: `Checking delivery status for ${trackingNumber}`
                }
            ]
        }
    }
)

// Let's add a helper funtion to simulate fetching weather data

async function getWeatherByCity (city: string){
    if (city.toLowerCase() ==='new york'){
        return{
            temp:'22°C', forecast:'partly cloudy with a breeze',
        };
    }
      if (city.toLowerCase() ==='london'){
        return{
            temp:'16°C', forecast:'rainy and overcast',
        };
    }
    return { temp: null, error:'Weather data not available for this city' }
}

// solving the challenge
/*
server.tool(
    //name of the tool
    'getWeatherDataByCityName',
    // add a short description
    'Tool for getting weather data for a certain city',
    //define the input schema using zod
    {cityWeather: z.string().describe('weather data of the given city')}
    // the function that runs the tool
    async ({cityWeather})=>{
        return {
            content:[
                {
                    type: 'text',
                    text:`checking the weather for ${cityWeather}`
                }
            ]
        }
    }
)
*/

server.tool(
  'getWeatherByCityName',
  'Get weather data for New York or London',
  {
    city: z.string().describe('Name of the city to get weather for')
  },
  async ({city})=> {
    const weatherData = await getWeatherByCity(city);
     return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(weatherData)
        }
      ]
    };
  }

)
