namespace RestauranteAPI.Helpers;

public class ApiResponse<T>
{
    public bool Success { get; set; }
    public string? Message { get; set; }
    public T? Data { get; set; }
    public IEnumerable<string>? Errors { get; set; }

    public static ApiResponse<T> Ok(T data, string? message = null) => new()
    {
        Success = true,
        Data = data,
        Message = message
    };

    public static ApiResponse<T> Fail(string message, IEnumerable<string>? errors = null) => new()
    {
        Success = false,
        Message = message,
        Errors = errors
    };
}

public class PagedApiResponse<T>
{
    public bool Success { get; set; }
    public string? Message { get; set; }
    public IEnumerable<T>? Data { get; set; }
    public PaginationMeta? Pagination { get; set; }

    public static PagedApiResponse<T> Ok(IEnumerable<T> data, int totalItems, int pagina, int tamanioPagina) => new()
    {
        Success = true,
        Data = data,
        Pagination = new PaginationMeta
        {
            TotalItems = totalItems,
            Pagina = pagina,
            TamanioPagina = tamanioPagina,
            TotalPaginas = (int)Math.Ceiling((double)totalItems / tamanioPagina)
        }
    };
}

public class PaginationMeta
{
    public int TotalItems { get; set; }
    public int Pagina { get; set; }
    public int TamanioPagina { get; set; }
    public int TotalPaginas { get; set; }
    public bool TienePaginaSiguiente => Pagina < TotalPaginas;
    public bool TienePaginaAnterior => Pagina > 1;
}
