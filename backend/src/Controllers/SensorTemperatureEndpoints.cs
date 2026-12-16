using MaxTemp.Api.DTOs.Responses;

namespace MaxTemp.Api.Controllers;

public static class SensorTemperatureEndpoints
{
    public static IEndpointRouteBuilder MapSensorTemperatureEndpoints(
        this IEndpointRouteBuilder endpoints)
    {
        var summaries = new[]
        {
            "Freezing", "Bracing", "Chilly", "Cool", "Mild", "Warm", "Balmy", "Hot", "Sweltering", "Scorching"
        };

        endpoints.MapGet("/sensor-temperatures", () =>
        {
            var sensorTemperatures = Enumerable.Range(1, 5).Select(index =>
                new SensorTemperatureResponse(
                    DateOnly.FromDateTime(DateTime.Now.AddDays(index)),
                    Random.Shared.Next(-20, 55),
                    summaries[Random.Shared.Next(summaries.Length)]
                ))
                .ToArray();
            return sensorTemperatures;
        })
        .WithName("GetSensorTemperatures");

        return endpoints;
    }
}
