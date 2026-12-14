import { View, Text, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  footerWrapper: {
    position: "absolute",
    bottom: 10,
    left: 48,
    right: 48,
    zIndex: 20,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  column: {
    width: "30%",
  },
  bold: {
    // fontFamily: "Helvetica-Bold",
    marginBottom: 3,
    fontSize: 8,
  },
  gap: {
    marginBottom: 3,
    fontSize: 8,
  },
});

export const FooterSection = () => (
  <View style={styles.footerWrapper}>
    {/* COLUMN 1 */}
    <View style={{ width: "38%" }}>
      <Text style={styles.bold}>MOC Promotion GmbH</Text>
      <Text style={styles.gap}>Gewerbestraße 4</Text>
      <Text style={styles.gap}>90579 Langenzenn</Text>
      <Text style={styles.gap}>Deutschland</Text>
      <Text style={styles.gap}>Tel.: 030509313570</Text>
      <Text style={styles.gap}>E-Mail: support@moc-promotion.de</Text>
    </View>

    {/* COLUMN 2 */}
    <View style={{ width: "42%" }}>
      <Text style={styles.bold}>Bankverbindung</Text>
      <Text style={styles.gap}>Qonto</Text>
      <Text style={styles.gap}>IBAN: DE64100101233819356350</Text>
      <Text style={styles.gap}>BIC: QNTODEB2XXX</Text>
    </View>

    {/* COLUMN 3 */}
    <View style={{ width: "20%" }}>
      <Text style={styles.bold}>Vertreten durch</Text>
      <Text style={styles.gap}>Herr Marco Oberste</Text>
      <Text style={styles.gap}>Ust-IdNr: DE454714336</Text>
    </View>
  </View>
);
