import 'dart:convert';
import 'dart:io';

import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';

class ApiClient {
  static String get _baseUrl {
    if (Platform.isAndroid) {
      return "http://10.0.2.2:5000/api";
    }
    return "http://127.0.0.1:5000/api";
  }

  static dynamic _parseResponse(http.Response res) {
    final body = res.body;
    if (body.isEmpty) return null;
    if (body.trim().startsWith("<")) {
      throw Exception("Server returned HTML. Is the API running on port 5000?");
    }
    try {
      return jsonDecode(body);
    } catch (_) {
      throw Exception("Invalid JSON response from server");
    }
  }

  static Future<Map<String, dynamic>> post(String path, Map body) async {
    final res = await http.post(
      Uri.parse("$_baseUrl$path"),
      headers: {"Content-Type": "application/json", "Accept": "application/json"},
      body: jsonEncode(body),
    );
    final data = _parseResponse(res);
    if (res.statusCode >= 400) {
      throw Exception(
        (data is Map && data["message"] != null) ? data["message"].toString() : "Request failed",
      );
    }
    return data is Map<String, dynamic> ? data : {"data": data};
  }

  static Future<dynamic> get(String path) async {
    final prefs = await SharedPreferences.getInstance();
    final token = prefs.getString("token");

    final res = await http.get(
      Uri.parse("$_baseUrl$path"),
      headers: {
        "Accept": "application/json",
        if (token != null) "Authorization": "Bearer $token",
      },
    );
    final data = _parseResponse(res);
    if (res.statusCode >= 400) {
      throw Exception(
        (data is Map && data["message"] != null) ? data["message"].toString() : "Request failed",
      );
    }
    return data;
  }
}
