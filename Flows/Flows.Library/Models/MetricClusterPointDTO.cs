public class MetricClusterPointDTO
{
    public Guid PlayerUid { get; set; }
    public string PlayerName { get; set; }
    public double Value { get; set; }
    public int ClusterId { get; set; }
    public double Centroid { get; set; }
}
