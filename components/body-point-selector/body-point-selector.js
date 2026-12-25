Component({
  properties: {
    imageSrc: { type: String, value: '' },
    // Height / width * 100 for the supplied illustration; defaults to 780 / 920.
    imageHeightPercent: { type: Number, value: 84.7826 },
    // One array drives both the illustration and the label list.
    zones: { type: Array, value: [], observer: '_buildStates' },
    selectedIds: { type: Array, value: [], observer: '_buildStates' },
    multiSelect: { type: Boolean, value: false },
    showLabels: { type: Boolean, value: true },
    showNumbers: { type: Boolean, value: true },
  },

  data: { zoneStates: [] },

  lifetimes: {
    attached() { this._buildStates(); },
  },

  methods: {
    _buildStates() {
      const { zones, selectedIds } = this.properties;
      this.setData({
        zoneStates: (zones || []).filter((zone) =>
          Number.isFinite(zone.x) && Number.isFinite(zone.y) &&
          zone.x >= 0 && zone.x <= 100 && zone.y >= 0 && zone.y <= 100
        ).map((zone) => ({
          id: zone.id,
          label: zone.label || '',
          x: zone.x,
          y: zone.y,
          status: ['pending', 'completed', 'abnormal'].includes(zone.status) ? zone.status : 'pending',
          disabled: zone.disabled === true,
          labelX: zone.x < 50 ? 0 : 73,
          lineX: zone.x < 50 ? 27 : zone.x,
          lineWidth: zone.x < 50 ? Math.max(0, zone.x - 27) : Math.max(0, 73 - zone.x),
          statusText: zone.status === 'completed' ? '已记录' : zone.status === 'abnormal' ? '需关注' : '待记录',
          selected: (selectedIds || []).includes(zone.id),
        })),
      });
    },

    onZoneTap(e) {
      const id = e.currentTarget.dataset.id;
      const zone = this.data.zoneStates.find((item) => item.id === id);
      if (!zone || zone.disabled) return;
      const { selectedIds, multiSelect } = this.properties;
      const nextIds = multiSelect
        ? (selectedIds || []).includes(id)
          ? selectedIds.filter((selected) => selected !== id)
          : [...(selectedIds || []), id]
        : [id];
      // Both the map and the list emit the same event; the parent updates zones/selectedIds.
      this.triggerEvent('zoneselect', { zoneId: id, zone: (this.properties.zones || []).find((item) => item.id === id), selectedIds: nextIds, zones: this.properties.zones });
    },
  },
});
