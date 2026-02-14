import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../core/network/api_client.dart';

class MyBookingsScreen extends StatefulWidget {
  const MyBookingsScreen({super.key});

  @override
  State<MyBookingsScreen> createState() => _MyBookingsScreenState();
}

class _MyBookingsScreenState extends State<MyBookingsScreen> {
  List<dynamic> _bookings = [];
  bool _loading = true;
  String? _error;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    setState(() {
      _loading = true;
      _error = null;
    });
    try {
      final prefs = await SharedPreferences.getInstance();
      final email = prefs.getString("userEmail");
      final path = email != null ? "/bookings?email=${Uri.encodeComponent(email)}" : "/bookings";
      final res = await ApiClient.get(path);
      if (!mounted) return;
      setState(() {
        _bookings = res is List ? res : [];
        _loading = false;
      });
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _error = e.toString().replaceFirst("Exception: ", "");
        _bookings = [];
        _loading = false;
      });
    }
  }

  void _showBookingDetails(Map<String, dynamic> b) {
    final turf = b["turfId"];
    final turfName = turf is Map ? (turf["name"] ?? "—") : "—";
    final turfLoc = turf is Map ? (turf["location"] ?? "") : "";

    showModalBottomSheet(
      context: context,
      backgroundColor: Colors.transparent,
      isScrollControlled: true,
      builder: (ctx) => Container(
        padding: const EdgeInsets.all(24),
        decoration: const BoxDecoration(
          color: Color(0xFF1e293b),
          borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
        ),
        child: SingleChildScrollView(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            mainAxisSize: MainAxisSize.min,
            children: [
              Center(
                child: Container(width: 40, height: 4, decoration: BoxDecoration(color: Colors.white24, borderRadius: BorderRadius.circular(2))),
              ),
              const SizedBox(height: 20),
              const Text("Booking Details", style: TextStyle(fontSize: 22, fontWeight: FontWeight.w700, color: Colors.white)),
              const SizedBox(height: 20),
              _detailRow("Turf", turfName),
              _detailRow("Location", turfLoc),
              _detailRow("Date", b["date"] ?? "—"),
              _detailRow("Time", "${b["startTime"] ?? ""} – ${b["endTime"] ?? ""}"),
              _detailRow("Status", b["status"] ?? "—"),
              _detailRow("Payment", b["paymentMethod"] ?? "—"),
              _detailRow("Amount", b["amount"] != null ? "₹${b["amount"]}" : "—"),
              _detailRow("Name", b["userName"] ?? "—"),
              _detailRow("Email", b["userEmail"] ?? "—"),
              _detailRow("Phone", b["userPhone"] ?? "—"),
            ],
          ),
        ),
      ),
    );
  }

  Widget _detailRow(String label, String value) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          SizedBox(width: 100, child: Text(label, style: TextStyle(color: Colors.white.withValues(alpha: 0.6), fontSize: 14))),
          Expanded(child: Text(value, style: const TextStyle(color: Colors.white, fontSize: 14))),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
            colors: [Color(0xFF0f172a), Color(0xFF1e1b4b), Color(0xFF0f172a)],
          ),
        ),
        child: SafeArea(
          child: CustomScrollView(
            slivers: [
              SliverToBoxAdapter(
                child: Padding(
                  padding: const EdgeInsets.all(20),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text("My Bookings", style: TextStyle(fontSize: 24, fontWeight: FontWeight.w700, color: Colors.white)),
                      Text("View your booking details", style: TextStyle(color: Colors.white.withValues(alpha: 0.6), fontSize: 15)),
                    ],
                  ),
                ),
              ),
              if (_loading)
                const SliverFillRemaining(child: Center(child: CircularProgressIndicator(color: Color(0xFF10b981))))
              else if (_error != null)
                SliverPadding(
                  padding: const EdgeInsets.all(20),
                  sliver: SliverToBoxAdapter(
                    child: Column(
                      children: [
                        Text(_error!, style: const TextStyle(color: Colors.red), textAlign: TextAlign.center),
                        TextButton(onPressed: _load, child: const Text("Retry")),
                      ],
                    ),
                  ),
                )
              else if (_bookings.isEmpty)
                SliverFillRemaining(
                  child: Center(
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Icon(Icons.event_busy, size: 64, color: Colors.white.withValues(alpha: 0.3)),
                        const SizedBox(height: 16),
                        Text("No bookings yet", style: TextStyle(color: Colors.white.withValues(alpha: 0.6), fontSize: 18)),
                      ],
                    ),
                  ),
                )
              else
                SliverPadding(
                  padding: const EdgeInsets.symmetric(horizontal: 20),
                  sliver: SliverList(
                    delegate: SliverChildBuilderDelegate(
                      (context, i) {
                        final b = _bookings[i] as Map<String, dynamic>;
                        final turf = b["turfId"];
                        final turfName = turf is Map ? (turf["name"] ?? "Turf") : "Turf";
                        final status = b["status"] ?? "—";
                        final statusColor = status == "CONFIRMED" ? const Color(0xFF10b981) : status == "LOCKED" ? Colors.orange : Colors.grey;

                        return Container(
                          margin: const EdgeInsets.only(bottom: 16),
                          decoration: BoxDecoration(
                            color: const Color(0xFF1e293b).withValues(alpha: 0.8),
                            borderRadius: BorderRadius.circular(20),
                            border: Border.all(color: Colors.white.withValues(alpha: 0.06)),
                          ),
                          child: Material(
                            color: Colors.transparent,
                            child: InkWell(
                              onTap: () => _showBookingDetails(b),
                              borderRadius: BorderRadius.circular(20),
                              child: Padding(
                                padding: const EdgeInsets.all(20),
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Row(
                                      children: [
                                        Container(
                                          padding: const EdgeInsets.all(10),
                                          decoration: BoxDecoration(color: const Color(0xFF10b981).withValues(alpha: 0.15), borderRadius: BorderRadius.circular(12)),
                                          child: const Icon(Icons.sports_soccer, color: Color(0xFF10b981)),
                                        ),
                                        const SizedBox(width: 16),
                                        Expanded(
                                          child: Column(
                                            crossAxisAlignment: CrossAxisAlignment.start,
                                            children: [
                                              Text(turfName, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w600, color: Colors.white)),
                                              Text("${b["date"]} • ${b["startTime"]} – ${b["endTime"]}", style: TextStyle(color: Colors.white.withValues(alpha: 0.6), fontSize: 14)),
                                            ],
                                          ),
                                        ),
                                        Container(
                                          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                                          decoration: BoxDecoration(color: statusColor.withValues(alpha: 0.2), borderRadius: BorderRadius.circular(8)),
                                          child: Text(status, style: TextStyle(color: statusColor, fontWeight: FontWeight.w600, fontSize: 12)),
                                        ),
                                      ],
                                    ),
                                    if (b["amount"] != null) ...[
                                      const SizedBox(height: 12),
                                      Text("₹${b["amount"]}", style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: Color(0xFF10b981))),
                                    ],
                                  ],
                                ),
                              ),
                            ),
                          ),
                        );
                      },
                      childCount: _bookings.length,
                    ),
                  ),
                ),
            ],
          ),
        ),
      ),
    );
  }
}
